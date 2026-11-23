import { useState, useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { Menu, X } from 'lucide-react';
import { CartButton } from '@godaddy/gd-commerce-storefront';
import { useTranslation } from 'react-i18next';
import { defaultLanguage } from '@/lib/i18n/config';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { lang } = useParams<{ lang: string }>();
  const { t, i18n } = useTranslation();
  const currentLang = lang ?? defaultLanguage;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll(); // check immediately on mount
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: t('nav.shop'), href: `/${currentLang}/shop` },
    { label: t('nav.interiors'), href: `/${currentLang}/interiors` },
    { label: t('nav.process'), href: `/${currentLang}/process` },
    { label: t('nav.about'), href: `/${currentLang}/about` },
    { label: t('nav.contact'), href: `/${currentLang}/contact` },
  ];

  const handleLangSwitch = (code: string) => {
    const langRe = new RegExp('^/(en|sr)(/|$)');
    const newPath = location.pathname.replace(langRe, `/${code}$2`);
    i18n.changeLanguage(code);
    window.location.href = newPath || `/${code}`;
  };

  // Transparent header (top of page, over hero image/video) → white text
  // Scrolled header (over page background) → dark text
  const navTextClass = scrolled
    ? 'text-foreground/60 hover:text-foreground'
    : 'text-white/80 hover:text-white';

  const navUnderlineClass = scrolled ? 'bg-foreground' : 'bg-white';

  const langTextClass = scrolled ? 'text-foreground/40' : 'text-white/50';
  const langActiveClass = scrolled ? 'text-foreground' : 'text-white';
  const langDividerClass = scrolled ? 'text-foreground/20' : 'text-white/30';

  const mobileIconClass = scrolled
    ? 'text-foreground/70 hover:text-foreground'
    : 'text-white/80 hover:text-white';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-background/97 backdrop-blur-md shadow-[0_1px_0_0_hsl(var(--border)/0.6)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-16 h-16 md:h-24 flex items-center justify-between">
        {/* Logo */}
        <Link to={`/${currentLang}`} className="flex items-center shrink-0">
          <img
            src="/airo-assets/images/logo/horizontal"
            alt="Borme Studio"
            className="block h-auto max-h-9 md:max-h-12 w-auto max-w-[180px] object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`relative text-[11px] tracking-[0.3em] uppercase transition-colors duration-400 group ${navTextClass}`}
            >
              {link.label}
              <span className={`absolute -bottom-0.5 left-0 w-0 h-px transition-all duration-500 group-hover:w-full ${navUnderlineClass}`} />
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          {/* Language switcher */}
          <div className={`hidden md:flex items-center gap-1 text-[10px] tracking-[0.3em] uppercase ${langTextClass}`}>
            {['en', 'sr'].map((code, i, arr) => (
              <span key={code} className="flex items-center gap-1">
                <button
                  onClick={() => handleLangSwitch(code)}
                  className={`transition-colors duration-200 ${
                    currentLang === code
                      ? `${langActiveClass} font-medium`
                      : `hover:${langActiveClass}`
                  }`}
                  aria-label={`Switch to ${code === 'en' ? 'English' : 'Srpski'}`}
                >
                  {code.toUpperCase()}
                </button>
                {i < arr.length - 1 && <span className={langDividerClass}>/</span>}
              </span>
            ))}
          </div>

          {/* Cart — CSS in globals handles font; add data attr for color context */}
          <div className={`borme-cart-btn ${scrolled ? '' : 'borme-cart-btn--light'}`}>
            <CartButton />
          </div>

          <button
            className={`md:hidden transition-colors duration-300 ${mobileIconClass}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t('header.closeMenu') : t('header.openMenu')}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile menu — always dark bg so always dark text */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 bg-background/98 backdrop-blur-sm ${
          mobileOpen ? 'max-h-80 border-t border-border' : 'max-h-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col px-8 py-8 gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-[11px] tracking-[0.3em] uppercase text-foreground/60 hover:text-foreground transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-3 pt-2 border-t border-border">
            {['en', 'sr'].map((code) => (
              <button
                key={code}
                onClick={() => handleLangSwitch(code)}
                className={`text-xs tracking-widest uppercase transition-colors duration-200 ${
                  currentLang === code
                    ? 'text-foreground font-medium'
                    : 'text-foreground/40 hover:text-foreground'
                }`}
              >
                {code === 'en' ? 'English' : 'Srpski'}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}

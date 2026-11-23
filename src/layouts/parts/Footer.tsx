import { Link, useParams } from 'react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { defaultLanguage } from '@/lib/i18n/config';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { t } = useTranslation();
  const { lang } = useParams<{ lang: string }>();
  const currentLang = lang ?? defaultLanguage;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  const shopLinks = t('footer.shopLinks', { returnObjects: true }) as string[];
  const studioLinks = [
    { label: t('footer.studioLinks.about'), href: `/${currentLang}/about` },
    { label: t('footer.studioLinks.process'), href: `/${currentLang}/process` },
    { label: t('footer.studioLinks.interiors'), href: `/${currentLang}/interiors` },
    { label: t('footer.studioLinks.contact'), href: `/${currentLang}/contact` },
  ];

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to={`/${currentLang}`} className="inline-block mb-4">
              <img
                src="/airo-assets/images/logo/horizontal"
                alt="Borme Studio"
                className="block h-auto max-h-7 w-auto max-w-[130px] object-contain"
              />
            </Link>
            <p className="text-[13px] text-muted-foreground leading-relaxed max-w-[200px] mt-1">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-[10px] tracking-[0.3em] uppercase text-foreground/40 mb-6">{t('footer.shopHeading')}</h3>
            <nav aria-label="Footer shop links" className="flex flex-col gap-3">
              {shopLinks.map((item) => (
                <Link
                  key={item}
                  to={`/${currentLang}/shop`}
                  className="text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-300 leading-relaxed"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* Studio */}
          <div>
            <h3 className="text-[10px] tracking-[0.3em] uppercase text-foreground/40 mb-6">{t('footer.studioHeading')}</h3>
            <nav aria-label="Footer studio links" className="flex flex-col gap-3">
              {studioLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-300 leading-relaxed"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-[10px] tracking-[0.3em] uppercase text-foreground/40 mb-6">{t('footer.newsletterHeading')}</h3>
            <p className="text-[13px] text-muted-foreground mb-5 leading-relaxed">
              {t('footer.newsletterBody')}
            </p>
            {submitted ? (
              <p className="text-sm text-foreground/70 italic">{t('footer.thankYou')}</p>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('footer.newsletterPlaceholder')}
                  required
                  aria-label={t('footer.emailLabel')}
                  className="w-full bg-transparent border-b border-border text-sm text-foreground placeholder:text-muted-foreground py-2 focus:outline-none focus:border-foreground transition-colors duration-300"
                />
                <button
                  type="submit"
                  className="self-start text-[10px] tracking-[0.3em] uppercase text-foreground/60 hover:text-foreground transition-colors duration-300 border-b border-transparent hover:border-foreground pb-0.5 mt-1"
                >
                  {t('footer.subscribe')}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 pt-8 border-t border-border/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-[11px] text-muted-foreground/60 tracking-wide">
            {t('footer.copyright', { year: new Date().getFullYear() })}
          </p>
          <p className="text-[11px] text-muted-foreground/60 tracking-wide">
            {t('footer.crafted')}
          </p>
        </div>
      </div>
    </footer>
  );
}

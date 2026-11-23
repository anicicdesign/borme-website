import { Helmet } from '@dr.pogodin/react-helmet';
import { Catalog } from '@godaddy/gd-commerce-storefront';
import { useTranslation } from 'react-i18next';

export default function ProductsPage() {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>{t('shop.title')}</title>
        <meta
          name="description"
          content="Browse the Borme Studio collection — curated home decor and lifestyle objects chosen for their craft, calm, and capacity to last."
        />
        <link rel="canonical" href="https://bormestudio.com/shop" />
        <meta property="og:title" content="Shop — Borme Studio" />
        <meta property="og:description" content="Curated home decor and lifestyle objects." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://bormestudio.com/shop" />
      </Helmet>

      <main className="pt-28 md:pt-40 pb-28 px-8 md:px-16 max-w-7xl mx-auto">
        {/* Page heading */}
        <div className="mb-20">
          <p className="label-eyebrow mb-4">
            Collection
          </p>
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-light text-foreground mb-5"
            style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}
          >
            {t('shop.heading')}
          </h1>
          <p className="body-editorial max-w-md">{t('shop.subheading')}</p>
          <div className="w-6 h-px bg-border/60 mt-8" />
        </div>

        {/* Commerce catalog */}
        <Catalog showHeader={false} />
      </main>
    </>
  );
}

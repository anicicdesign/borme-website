import { Helmet } from '@dr.pogodin/react-helmet';
import { ProductDetails } from '@godaddy/gd-commerce-storefront';
import { useTranslation } from 'react-i18next';

export default function ProductPage() {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>{t('product.title')}</title>
        <meta
          name="description"
          content="Curated home decor and lifestyle objects from Borme Studio — chosen for their craft, calm, and capacity to last."
        />
      </Helmet>

      <main className="pt-24 md:pt-32 pb-24 px-6 md:px-10 max-w-7xl mx-auto">
        <h1 className="sr-only">{t('product.title')}</h1>
        <ProductDetails />
      </main>
    </>
  );
}

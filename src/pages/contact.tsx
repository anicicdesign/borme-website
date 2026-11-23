import { Helmet } from '@dr.pogodin/react-helmet';
import { useParams } from 'react-router';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import StumpConfigurator from '@/components/StumpConfigurator';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
} as const;

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const;

const siteUrl = 'https://bormestudio.com';

export default function ContactPage() {
  const { t } = useTranslation();
  const { lang } = useParams<{ lang: string }>();
  void lang;

  return (
    <>
      <Helmet>
        <title>{t('contact.title')}</title>
        <meta name="description" content={t('contact.metaDescription')} />
        <link rel="canonical" href={`${siteUrl}/contact`} />
        <meta property="og:title" content={t('contact.title')} />
        <meta property="og:description" content={t('contact.metaDescription')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/contact`} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          '@id': `${siteUrl}/contact#webpage`,
          name: t('contact.title'),
          url: `${siteUrl}/contact`,
          isPartOf: { '@id': `${siteUrl}/#website` },
          about: { '@id': `${siteUrl}/#organization` },
        }).replace(/</g, '\u003c')}</script>
      </Helmet>

      <main className="pt-28 md:pt-36 pb-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 md:gap-24">

            {/* Left — heading */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="flex flex-col gap-6 md:sticky md:top-32 md:self-start"
            >
              <motion.div variants={fadeUp}>
                <div className="w-8 h-px bg-border mb-6" />
                <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground mb-4">
                  {t('contact.configurator.eyebrow')}
                </p>
                <h1
                  className="text-4xl md:text-5xl font-light text-foreground leading-tight"
                  style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}
                >
                  {t('contact.configurator.heading')}
                </h1>
              </motion.div>
              <motion.p
                variants={fadeUp}
                className="body-editorial"
              >
                {t('contact.configurator.subheading')}
              </motion.p>
            </motion.div>

            {/* Right — configurator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <StumpConfigurator />
            </motion.div>
          </div>
        </div>
      </main>
    </>
  );
}

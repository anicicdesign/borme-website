import { Helmet } from '@dr.pogodin/react-helmet';
import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { defaultLanguage } from '@/lib/i18n/config';

const siteUrl = 'https://bormestudio.com';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' as const } },
} as const;

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.1, ease: 'easeOut' as const } },
} as const;

export default function ProcessPage() {
  const { t } = useTranslation();
  const { lang } = useParams<{ lang: string }>();
  const _lang = lang ?? defaultLanguage;

  return (
    <>
      <Helmet>
        <title>{t('processPage.title')}</title>
        <meta name="description" content={t('processPage.metaDescription')} />
        <link rel="canonical" href={`${siteUrl}/process`} />
        <meta property="og:title" content={t('processPage.title')} />
        <meta property="og:description" content={t('processPage.metaDescription')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/process`} />
        <meta property="og:image" content="/airo-assets/images/pages/process/hero" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="/airo-assets/images/pages/process/hero" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          '@id': `${siteUrl}/process#webpage`,
          name: t('processPage.title'),
          url: `${siteUrl}/process`,
          isPartOf: { '@id': `${siteUrl}/#website` },
          about: { '@id': `${siteUrl}/#organization` },
        }).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main>

        {/* 01 HERO */}
        <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
          <img
            src="/airo-assets/images/pages/process/hero"
            alt={t('processPage.heroAlt')}
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            width={1600}
            height={900}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/70 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 px-8 md:px-16 pb-14 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: 'easeOut', delay: 0.15 }}
            >
              <p className="text-[10px] tracking-[0.35em] uppercase text-white/50 mb-4">
                {t('processPage.heroEyebrow')}
              </p>
              <h1
                className="text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-light text-white leading-none"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.01em' }}
              >
                {t('processPage.heroHeading')}
              </h1>
            </motion.div>
          </div>
        </section>

        {/* 02 PHILOSOPHY */}
        <section className="py-28 md:py-40 px-8 md:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-6 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="md:col-span-5 md:col-start-1 flex flex-col gap-7 md:pt-16"
            >
              <p className="label-eyebrow">
                {t('processPage.philosophyEyebrow')}
              </p>
              <p
                className="text-3xl md:text-4xl font-light text-foreground leading-snug"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {t('processPage.philosophyLead')}
              </p>
              <p className="body-editorial max-w-sm">
                {t('processPage.philosophyBody1')}
              </p>
              <p className="body-editorial max-w-sm">
                {t('processPage.philosophyBody2')}
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeIn}
              className="md:col-span-6 md:col-start-7 overflow-hidden aspect-[3/4]"
            >
              <img
                src="/airo-assets/images/pages/process/chapter-1"
                alt={t('processPage.philosophyImageAlt')}
                className="w-full h-full object-cover"
                loading="lazy"
                width={900}
                height={1200}
              />
            </motion.div>
          </div>
        </section>

        {/* 03 DOCUMENTARY VIDEO */}
        <section className="relative w-full overflow-hidden bg-foreground" style={{ aspectRatio: '16/8', maxHeight: '80vh' }}>
          <video
            src="/airo-assets/videos/pages/process/documentary"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />
          <div className="absolute bottom-8 left-8 md:left-16 pointer-events-none">
            <p className="text-[10px] tracking-[0.35em] uppercase text-white/40">
              {t('processPage.videoCaption')}
            </p>
          </div>
        </section>

        {/* 04 WORKSHOP FRAGMENTS */}
        <section className="py-28 md:py-40 px-8 md:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-end">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeIn}
              className="md:col-span-7 overflow-hidden aspect-[4/3]"
            >
              <img
                src="/airo-assets/images/pages/process/chapter-2"
                alt={t('processPage.workshopImageAlt')}
                className="w-full h-full object-cover"
                loading="lazy"
                width={1200}
                height={900}
              />
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
              className="md:col-span-4 md:col-start-9 flex flex-col gap-6 md:pb-12"
            >
              <p className="label-eyebrow">
                {t('processPage.workshopEyebrow')}
              </p>
              <p
                className="text-2xl md:text-3xl font-light text-foreground leading-snug"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {t('processPage.workshopHeading')}
              </p>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                {t('processPage.workshopBody')}
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeIn}
              className="md:col-span-4 md:col-start-9 overflow-hidden aspect-[4/5]"
            >
              <img
                src="/airo-assets/images/pages/process/chapter-3-2"
                alt={t('processPage.workshopImage2Alt')}
                className="w-full h-full object-cover"
                loading="lazy"
                width={600}
                height={750}
              />
            </motion.div>
          </div>
        </section>

        {/* 05 CRACK STORY */}
        <section className="py-24 md:py-36 px-8 md:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeIn}
              className="md:col-span-5 overflow-hidden aspect-[3/4]"
            >
              <img
                src="/airo-assets/images/uploads/hero-objava4-drvo-crop-h"
                alt={t('processPage.crackImageAlt')}
                className="w-full h-full object-cover"
                loading="lazy"
                width={700}
                height={933}
              />
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
              className="md:col-span-6 md:col-start-7 flex flex-col gap-7"
            >
              <p className="label-eyebrow">
                {t('processPage.crackEyebrow')}
              </p>
              <p
                className="text-3xl md:text-4xl font-light text-foreground leading-snug italic"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {t('processPage.crackHeading')}
              </p>
              <p className="body-editorial">
                {t('processPage.crackBody1')}
              </p>
              <p className="body-editorial">
                {t('processPage.crackBody2')}
              </p>
              <p
                className="text-lg md:text-xl font-light text-foreground/70 leading-snug mt-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {t('processPage.crackCoda')}
              </p>
            </motion.div>
          </div>
        </section>

        {/* 06 STATEMENT — dark background, oversized type */}
        <section className="relative w-full bg-foreground py-28 md:py-40 px-8 md:px-16 overflow-hidden">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="max-w-5xl mx-auto"
          >
            <p className="text-[10px] tracking-[0.35em] uppercase text-white/30 mb-10">
              {t('processPage.statementEyebrow')}
            </p>
            <p
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.01em' }}
            >
              {t('processPage.statementLine1')}
              <br />
              <span className="italic opacity-70">{t('processPage.statementLine2')}</span>
              <br />
              {t('processPage.statementLine3')}
            </p>
          </motion.div>
        </section>

        {/* 07 INDIVIDUALITY GALLERY */}
        <section className="py-28 md:py-40 px-8 md:px-16 max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="mb-14 max-w-xl"
          >
            <p className="label-eyebrow mb-5">
              {t('processPage.individualityEyebrow')}
            </p>
            <p
              className="text-3xl md:text-4xl font-light text-foreground leading-snug"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t('processPage.individualityHeading')}
            </p>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mt-5 max-w-sm">
              {t('processPage.individualityBody')}
            </p>
          </motion.div>

          <div className="grid grid-cols-12 gap-3 md:gap-4">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} variants={fadeIn}
              className="col-span-12 md:col-span-7 overflow-hidden aspect-[16/9]"
            >
              <img src="/airo-assets/images/pages/process/hero" alt={t('processPage.gallery1Alt')}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy" width={1200} height={675} />
            </motion.div>
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} variants={fadeIn}
              className="col-span-12 md:col-span-5 overflow-hidden aspect-[4/5]"
            >
              <img src="/airo-assets/images/pages/process/chapter-1-2" alt={t('processPage.gallery2Alt')}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy" width={700} height={875} />
            </motion.div>
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} variants={fadeIn}
              className="col-span-6 md:col-span-4 overflow-hidden aspect-[4/5]"
            >
              <img src="/airo-assets/images/pages/process/chapter-3" alt={t('processPage.gallery3Alt')}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy" width={600} height={750} />
            </motion.div>
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} variants={fadeIn}
              className="col-span-6 md:col-span-4 overflow-hidden aspect-[4/5] md:mt-12"
            >
              <img src="/airo-assets/images/pages/process/chapter-2-2" alt={t('processPage.gallery4Alt')}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy" width={600} height={750} />
            </motion.div>
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} variants={fadeIn}
              className="col-span-12 md:col-span-4 overflow-hidden aspect-[16/9] md:aspect-[4/5]"
            >
              <img src="/airo-assets/images/pages/home/lifestyle-2" alt={t('processPage.gallery5Alt')}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy" width={600} height={750} />
            </motion.div>
          </div>
        </section>

        {/* 08 CLOSING */}
        <section className="py-28 md:py-40 px-8 md:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeIn}
              className="md:col-span-6 overflow-hidden aspect-[4/5]"
            >
              <img
                src="/airo-assets/images/pages/home/hero-2"
                alt={t('processPage.closingImageAlt')}
                className="w-full h-full object-cover"
                loading="lazy"
                width={900}
                height={1125}
              />
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
              className="md:col-span-5 md:col-start-8 flex flex-col gap-8"
            >
              <p
                className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-tight"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.01em' }}
              >
                {t('processPage.closingHeading')}
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-xs">
                {t('processPage.closingBody')}
              </p>
              <Link
                to={`/${_lang}/shop`}
                className="inline-flex items-center gap-3 text-xs tracking-[0.25em] uppercase text-foreground border-b border-foreground/30 pb-1 w-fit hover:border-foreground transition-colors duration-300"
              >
                {t('processPage.closingCta')}
                <span aria-hidden="true">→</span>
              </Link>
            </motion.div>
          </div>
        </section>

      </main>
    </>
  );
}

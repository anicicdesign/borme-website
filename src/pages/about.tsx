import { Helmet } from '@dr.pogodin/react-helmet';
import { Link, useParams } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { defaultLanguage } from '@/lib/i18n/config';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
} as const;

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
} as const;

const siteUrl = 'https://bormestudio.com';

export default function AboutPage() {
  const { t } = useTranslation();
  const { lang } = useParams<{ lang: string }>();
  const currentLang = lang ?? defaultLanguage;

  const storyBody = t('about.story.body', { returnObjects: true }) as string[];
  const values = t('about.values', { returnObjects: true }) as Array<{ title: string; body: string }>;
  const philosophyBody = t('about.philosophy.body', { returnObjects: true }) as string[];

  return (
    <>
      <Helmet>
        <title>{t('about.title')}</title>
        <meta name="description" content={t('about.metaDescription')} />
        <link rel="canonical" href={`${siteUrl}/about`} />
        <meta property="og:title" content={t('about.title')} />
        <meta property="og:description" content={t('about.hero.subheading')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/about`} />
        <meta property="og:image" content="/airo-assets/images/pages/about/hero" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="/airo-assets/images/pages/about/hero" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          '@id': `${siteUrl}/about#webpage`,
          name: t('about.title'),
          url: `${siteUrl}/about`,
          isPartOf: { '@id': `${siteUrl}/#website` },
          about: { '@id': `${siteUrl}/#organization` },
        }).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main>
        {/* ── Hero ── */}
        <section className="relative w-full h-[70vh] min-h-[480px] overflow-hidden">
          <img
            src="/airo-assets/images/pages/about/hero"
            alt="Minimal studio workspace with ceramic objects and natural light"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            width={1600}
            height={900}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none" />

          <div className="absolute bottom-12 left-8 md:left-16 max-w-xl pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
              className="pointer-events-auto"
            >
              <p className="text-xs tracking-[0.3em] uppercase text-white/70 mb-3">
                {t('about.hero.eyebrow')}
              </p>
              <h1
                className="text-4xl md:text-5xl lg:text-6xl font-light text-white leading-tight"
              >
                {t('about.hero.heading')}
              </h1>
            </motion.div>
          </div>
        </section>

        {/* ── Opening statement ── */}
        <section className="py-20 md:py-28 px-6 md:px-10 max-w-3xl mx-auto text-center">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="text-xl md:text-2xl font-light text-foreground leading-relaxed"
          >
            {t('about.hero.subheading')}
          </motion.p>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="w-8 h-px bg-border mx-auto mt-10"
          />
        </section>

        {/* ── Story + Craft image ── */}
        <section className="py-4 md:py-8 px-6 md:px-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            {/* Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={stagger}
              className="order-2 md:order-1"
            >
              <motion.p
                variants={fadeUp}
                className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4"
              >
                {t('about.story.heading')}
              </motion.p>
              <div className="w-8 h-px bg-border mb-8" />
              {storyBody.map((text, i) => (
                <motion.p
                  key={i}
                  variants={fadeUp}
                  className="text-base md:text-lg text-muted-foreground leading-relaxed mb-5 last:mb-0"
                >
                  {text}
                </motion.p>
              ))}
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="order-1 md:order-2 aspect-[4/5] overflow-hidden bg-muted"
            >
              <img
                src="/airo-assets/images/pages/about/craft"
                alt="Hands shaping clay at a pottery wheel"
                className="w-full h-full object-cover"
                loading="lazy"
                width={800}
                height={1000}
              />
            </motion.div>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="py-28 md:py-40 px-8 md:px-16 max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="mb-14"
          >
            <p className="label-eyebrow mb-4">
              {t('about.valuesHeading')}
            </p>
            <div className="w-8 h-px bg-border" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14"
          >
            {values.map((value, i) => (
              <motion.div key={i} variants={fadeUp}>
                <h2
                  className="text-xl font-light text-foreground mb-4"
                >
                  {value.title}
                </h2>
                <div className="w-6 h-px bg-border mb-4" />
                <p className="text-[13px] text-muted-foreground leading-relaxed">
                  {value.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ── Philosophy ── */}
        <section className="py-20 md:py-28 px-6 md:px-10 bg-muted">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={stagger}
            >
              <motion.p
                variants={fadeUp}
                className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4"
              >
                {t('about.philosophy.heading')}
              </motion.p>
              <div className="w-8 h-px bg-border mb-10" />
              {philosophyBody.map((text, i) => (
                <motion.p
                  key={i}
                  variants={fadeUp}
                  className="text-lg md:text-xl font-light text-foreground leading-relaxed mb-6 last:mb-0"
                >
                  {text}
                </motion.p>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-24 md:py-32 px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
          >
            <Link
              to={`/${currentLang}/shop`}
              className="inline-flex items-center gap-3 text-sm tracking-[0.3em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300 group"
            >
              <span>{t('about.shopCta')}</span>
              <ArrowRight
                size={14}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </section>
      </main>
    </>
  );
}

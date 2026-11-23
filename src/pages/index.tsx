import { Helmet } from '@dr.pogodin/react-helmet';
import { Link, useParams } from 'react-router';
import { motion } from 'motion/react';
import { home } from 'virtual:content';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { defaultLanguage } from '@/lib/i18n/config';

interface SKUGroup {
  id: string;
  name: string;
  label: string;
  priceRange: { min: number; max: number };
  mediaObjects?: { edges: Array<{ node: { url: string; type: string } }> };
}

function formatPrice(cents: number): string {
  return (cents / 100).toLocaleString('de-DE', { minimumFractionDigits: 0 }) + ' RSD';
}

function useFeaturedProducts() {
  const [products, setProducts] = useState<SKUGroup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/commerce/products?first=3')
      .then((r) => r.json())
      .then((data: { skuGroups?: { edges: Array<{ node: SKUGroup }> } }) => {
        const edges = data.skuGroups?.edges ?? [];
        setProducts(edges.map((e) => e.node));
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading };
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' as const } },
} as const;

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.1, ease: 'easeOut' as const } },
} as const;

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
} as const;

export default function HomePage() {
  const siteUrl = 'https://bormestudio.com';
  const { products, loading } = useFeaturedProducts();
  const { t } = useTranslation();
  const { lang } = useParams<{ lang: string }>();
  const currentLang = lang ?? defaultLanguage;

  return (
    <>
      <Helmet>
        <title>Borme Studio — Objects for Considered Living</title>
        <meta
          name="description"
          content="Borme Studio curates minimal Scandinavian home decor and lifestyle objects — chosen for their craft, calm, and capacity to last."
        />
        <link rel="canonical" href={siteUrl} />
        <meta property="og:title" content="Borme Studio — Objects for Considered Living" />
        <meta property="og:description" content="Curated home decor and lifestyle objects. Minimal, intentional, enduring." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:image" content={`${siteUrl}/og-image.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Borme Studio — Objects for Considered Living" />
        <meta name="twitter:description" content="Curated home decor and lifestyle objects. Minimal, intentional, enduring." />
        <meta name="twitter:image" content={`${siteUrl}/og-image.jpg`} />
      </Helmet>

      <main>

        {/* ── Hero — full-bleed, text centered, minimal overlay ── */}
        <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <video
              src="/airo-assets/videos/pages/home/hero-video"
              autoPlay
              muted
              loop
              playsInline
              poster="/airo-assets/images/pages/home/hero"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
          {/* Very subtle vignette — bottom only, light touch */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />

          {/* Centered editorial statement */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="pointer-events-auto flex flex-col items-center gap-8"
            >
              <motion.p
                variants={fadeUp}
                className="label text-white/60"
              >
                {home.hero.eyebrow}
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[1.0] max-w-3xl"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.015em' }}
              >
                {home.hero.tagline}
              </motion.h1>
              <motion.div variants={fadeUp}>
                <Link
                  to={`/${currentLang}/shop`}
                  className="label text-white/70 hover:text-white transition-colors duration-500 inline-flex items-center gap-4 group"
                >
                  <span className="block w-6 h-px bg-white/50 group-hover:w-10 transition-all duration-500" />
                  {t('home.shopNow')}
                  <span className="block w-6 h-px bg-white/50 group-hover:w-10 transition-all duration-500" />
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
          >
            <span className="label text-white/40 text-[9px]">Scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-px h-8 bg-white/30"
            />
          </motion.div>
        </section>

        {/* ── Featured Products — editorial, generous spacing ── */}
        <section className="py-32 md:py-48 px-8 md:px-16">
          {/* Section label */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="mb-20 md:mb-28 flex items-center gap-6"
          >
            <span className="w-12 h-px bg-border" />
            <p className="label-eyebrow">{t('home.selectedWorks')}</p>
          </motion.div>

          {/* Product grid — asymmetric, Frama-style */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {[0, 1, 2].map((i) => (
                <div key={i} className="aspect-[3/4] bg-muted animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? null : (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-6"
            >
              {products.map((product, i) => {
                const colSpans = ['md:col-span-5', 'md:col-span-4', 'md:col-span-3'];
                const offsets = ['', 'md:mt-20', 'md:mt-10'];
                const aspects = ['aspect-[3/4]', 'aspect-[3/4]', 'aspect-[3/4]'];
                const imgSrc = product.mediaObjects?.edges?.[0]?.node?.url ?? '';

                return (
                  <motion.div
                    key={product.id}
                    variants={fadeUp}
                    className={`group ${colSpans[i] ?? 'md:col-span-4'} ${offsets[i] ?? ''}`}
                  >
                    <Link to={`/${currentLang}/products/${product.id}`} className="block">
                      {/* Image */}
                      <div className={`relative overflow-hidden bg-muted ${aspects[i] ?? 'aspect-[3/4]'} mb-6`}>
                        <img
                          src={imgSrc}
                          alt={product.label}
                          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                          loading={i === 0 ? 'eager' : 'lazy'}
                          width={600}
                          height={800}
                        />
                      </div>
                      {/* Caption — below image, editorial style */}
                      <div className="flex items-baseline justify-between gap-4">
                        <h3
                          className="text-xl md:text-2xl font-light text-foreground leading-tight group-hover:text-foreground/70 transition-colors duration-300"
                        >
                          {product.label}
                        </h3>
                        <span className="text-[11px] tracking-[0.15em] text-muted-foreground whitespace-nowrap shrink-0">
                          {formatPrice(product.priceRange.min)}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* View all link */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mt-20 md:mt-28 flex justify-end"
          >
            <Link
              to={`/${currentLang}/shop`}
              className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 hover:text-foreground transition-colors duration-400 inline-flex items-center gap-4 group"
            >
              {t('home.exploreCollection')}
              <span className="block w-8 h-px bg-current group-hover:w-14 transition-all duration-500" />
            </Link>
          </motion.div>
        </section>

        {/* ── Material statement — full-bleed image, text alongside ── */}
        <section className="grid grid-cols-1 md:grid-cols-2 min-h-[70vh]">
          {/* Image — left, full height */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeIn}
            className="relative overflow-hidden min-h-[50vh] md:min-h-full"
          >
            <img
              src="/airo-assets/images/pages/home/lifestyle-1"
              alt="Borme Studio object in a considered interior"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
              width={900}
              height={1100}
            />
          </motion.div>

          {/* Text — right, vertically centered, generous padding */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
            className="flex flex-col justify-center px-10 md:px-16 lg:px-20 py-20 md:py-28 bg-background gap-8"
          >
            <motion.div variants={fadeUp}>
              <span className="w-8 h-px bg-border block mb-8" />
              <p className="label-eyebrow mb-6">{t('home.personalization.eyebrow')}</p>
              <h2
                className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.05]"
              >
                {t('home.personalization.heading')}
              </h2>
            </motion.div>
            <motion.p variants={fadeUp} className="text-[15px] text-muted-foreground leading-[1.8] max-w-sm">
              {t('home.personalization.body1')}
            </motion.p>
            <motion.p variants={fadeUp} className="text-[15px] text-muted-foreground leading-[1.8] max-w-sm">
              {t('home.personalization.body2')}
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link
                to={`/${currentLang}/contact`}
                className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 hover:text-foreground transition-colors duration-400 inline-flex items-center gap-4 group"
              >
                {t('home.personalization.cta')}
                <span className="block w-8 h-px bg-current group-hover:w-14 transition-all duration-500" />
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* ── Core Values — horizontal editorial list ── */}
        <section className="py-32 md:py-48 px-8 md:px-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="mb-20 md:mb-28"
          >
            <span className="w-8 h-px bg-border block mb-8" />
            <h2
              className="text-4xl md:text-5xl font-light text-foreground leading-tight max-w-lg"
            >
              {t('home.valuesHeading')}
            </h2>
          </motion.div>

          {(() => {
            const values = t('home.values', { returnObjects: true }) as Array<{ number: string; title: string; body: string }>;
            return (
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={stagger}
                className="flex flex-col divide-y divide-border"
              >
                {values.map((value, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className="grid grid-cols-12 gap-6 py-8 md:py-10 items-baseline"
                  >
                    <span
                      className="col-span-2 md:col-span-1 text-[10px] tracking-[0.3em] text-muted-foreground/50"
                    >
                      {value.number}
                    </span>
                    <h3
                      className="col-span-10 md:col-span-3 text-xl md:text-2xl font-light text-foreground"
                    >
                      {value.title}
                    </h3>
                    <p className="col-span-12 md:col-span-7 md:col-start-5 text-[14px] text-muted-foreground leading-[1.8]">
                      {value.body}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            );
          })()}
        </section>

        {/* ── Material / Sustainability — image right ── */}
        <section className="grid grid-cols-1 md:grid-cols-2 min-h-[70vh]">
          {/* Text — left */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
            className="flex flex-col justify-center px-10 md:px-16 lg:px-20 py-20 md:py-28 bg-muted gap-8 order-2 md:order-1"
          >
            <motion.div variants={fadeUp}>
              <span className="w-8 h-px bg-border block mb-8" />
              <p className="label-eyebrow mb-6">{t('home.sustainability.eyebrow')}</p>
              <h2
                className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.05]"
              >
                {t('home.sustainability.heading')}
              </h2>
            </motion.div>
            <motion.p variants={fadeUp} className="text-[15px] text-muted-foreground leading-[1.8] max-w-sm">
              {t('home.sustainability.body1')}
            </motion.p>
            <motion.p variants={fadeUp} className="text-[15px] text-muted-foreground leading-[1.8] max-w-sm">
              {t('home.sustainability.body2')}
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-[11px] tracking-[0.05em] text-muted-foreground/60 leading-relaxed border-t border-border pt-6 max-w-sm"
            >
              {t('home.sustainability.guarantee.note')}
            </motion.p>
          </motion.div>

          {/* Image — right */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeIn}
            className="relative overflow-hidden min-h-[50vh] md:min-h-full order-1 md:order-2"
          >
            <img
              src="/airo-assets/images/pages/home/lifestyle-2"
              alt="Natural wood material detail"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
              width={900}
              height={1100}
            />
          </motion.div>
        </section>

        {/* ── Brand texture — full-bleed, no text overlay ── */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeIn}
          className="relative w-full h-[55vh] md:h-[70vh] overflow-hidden"
        >
          <img
            src="/airo-assets/images/pages/home/brand-texture"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            width={1600}
            height={900}
          />
        </motion.section>

        {/* ── Closing statement + dual CTA ── */}
        <section className="py-32 md:py-48 px-8 md:px-16">
          {/* Large editorial statement */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="mb-24 md:mb-36 max-w-4xl"
          >
            <span className="w-8 h-px bg-border block mb-8" />
            <p
              className="text-4xl md:text-6xl lg:text-7xl font-light text-foreground leading-[1.05]"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.015em' }}
            >
              {home.brandMoment.headline}
            </p>
          </motion.div>

          {/* Two paths — horizontal, no boxes */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-px border-t border-border"
          >
            {/* Shop */}
            <motion.div
              variants={fadeUp}
              className="pt-12 md:pt-16 pb-4 md:pr-16 flex flex-col gap-6"
            >
              <p className="label-eyebrow">01</p>
              <h2
                className="text-3xl md:text-4xl font-light text-foreground leading-tight"
              >
                {t('home.exploreCollection')}
              </h2>
              <Link
                to={`/${currentLang}/shop`}
                className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 hover:text-foreground transition-colors duration-400 inline-flex items-center gap-4 group mt-4"
              >
                {t('nav.shop')}
                <span className="block w-8 h-px bg-current group-hover:w-14 transition-all duration-500" />
              </Link>
            </motion.div>

            {/* Create yours */}
            <motion.div
              variants={fadeUp}
              className="pt-12 md:pt-16 pb-4 md:pl-16 md:border-l border-border flex flex-col gap-6"
            >
              <p className="label-eyebrow">02</p>
              <h2
                className="text-3xl md:text-4xl font-light text-foreground leading-tight"
              >
                {t('home.createYours')}
              </h2>
              <p className="text-[14px] text-muted-foreground leading-[1.8] max-w-xs">
                {t('home.createYoursDesc')}
              </p>
              <Link
                to={`/${currentLang}/contact`}
                className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 hover:text-foreground transition-colors duration-400 inline-flex items-center gap-4 group mt-4"
              >
                {t('nav.contact')}
                <span className="block w-8 h-px bg-current group-hover:w-14 transition-all duration-500" />
              </Link>
            </motion.div>
          </motion.div>
        </section>

      </main>
    </>
  );
}

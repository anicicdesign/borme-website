import { Helmet } from '@dr.pogodin/react-helmet';
import { Link, useParams } from 'react-router';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { defaultLanguage } from '@/lib/i18n/config';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } }
} as const;

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
} as const;

const siteUrl = 'https://bormestudio.com';

const galleryItems = [
{ slot: '/airo-assets/images/pages/interiors/gallery-1', aspect: 'aspect-[16/10]' },
{ slot: '/airo-assets/images/pages/interiors/gallery-2', aspect: 'aspect-[16/10]' },

{ slot: '/airo-assets/images/pages/interiors/gallery-4', aspect: 'aspect-[4/5]' },
{ slot: '/airo-assets/images/pages/interiors/gallery-5', aspect: 'aspect-[16/10]' },
{ slot: '/airo-assets/images/pages/interiors/gallery-6', aspect: 'aspect-[16/10]' }];


export default function InteriorsPage() {
  const { t } = useTranslation();
  const { lang } = useParams<{lang: string;}>();
  const currentLang = lang ?? defaultLanguage;

  return (
    <>
      <Helmet>
        <title>{t('interiors.title')}</title>
        <meta name="description" content={t('interiors.metaDescription')} />
        <link rel="canonical" href={`${siteUrl}/interiors`} />
        <meta property="og:title" content={t('interiors.title')} />
        <meta property="og:description" content={t('interiors.metaDescription')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/interiors`} />
        <meta property="og:image" content="/airo-assets/images/pages/interiors/hero" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="/airo-assets/images/pages/interiors/hero" />
        <script type="application/ld+json">{JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': `${siteUrl}/interiors#webpage`,
            name: t('interiors.title'),
            url: `${siteUrl}/interiors`,
            isPartOf: { '@id': `${siteUrl}/#website` },
            about: { '@id': `${siteUrl}/#organization` }
          }).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main>
        {/* Hero */}
        <section className="relative w-full h-[60vh] min-h-[400px] overflow-hidden">
          <img
            src="/airo-assets/images/pages/interiors/hero"
            alt="Minimal Scandinavian interior with natural wood objects"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            width={1600}
            height={900} />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />
          <div className="absolute bottom-10 left-8 md:left-16 max-w-2xl pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
              className="pointer-events-auto">
              
              <p className="text-xs tracking-[0.25em] uppercase text-white/70 mb-3">
                {t('interiors.eyebrow')}
              </p>
              <h1
                className="text-4xl md:text-5xl lg:text-6xl font-light text-white leading-tight"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}>
                
                {t('interiors.heading')}
              </h1>
            </motion.div>
          </div>
        </section>

        {/* Intro */}
        <section className="py-16 md:py-24 px-6 md:px-10 max-w-3xl mx-auto text-center">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="text-lg md:text-xl font-light text-muted-foreground leading-relaxed"
            style={{ fontFamily: 'var(--font-heading)' }}>
            
            {t('interiors.subheading')}
          </motion.p>
        </section>

        {/* Gallery grid */}
        <section className="px-6 md:px-10 max-w-7xl mx-auto pb-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            
            {galleryItems.map((item, i) =>
            <motion.div
              key={i}
              variants={fadeUp}
              className={`overflow-hidden bg-muted ${item.aspect}`}>
              
                <img
                src={item.slot}
                alt={t('interiors.galleryAlt')}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                loading="lazy"
                width={900}
                height={600} />
              
              </motion.div>
            )}
          </motion.div>
        </section>

        {/* Video moment — finished pieces, playful */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUp}
          className="mt-3 md:mt-4 overflow-hidden relative"
          style={{ aspectRatio: '16/7', maxHeight: '60vh' }}>
          
          <video
            src="/airo-assets/videos/pages/interiors/video"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
        </motion.section>

        {/* CTA strip */}
        <section className="py-28 md:py-40 px-8 md:px-16 max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-8 border-t border-border pt-12">
            
            <motion.div variants={fadeUp} className="flex-1">
              <p
                className="text-2xl md:text-3xl font-light text-foreground leading-snug"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}>
                
                {t('interiors.subheading')}
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-6">
              <Link
                to={`/${currentLang}/shop`}
                className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300 group">
                
                <span>{t('interiors.cta')}</span>
                <span className="block w-8 h-px bg-current transition-all duration-500 group-hover:w-14" />
              </Link>
              <Link
                to={`/${currentLang}/contact`}
                className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-primary hover:text-foreground transition-colors duration-300 group">
                
                <span>{t('interiors.customCta')}</span>
                <span className="block w-8 h-px bg-current transition-all duration-500 group-hover:w-14" />
              </Link>
            </motion.div>
          </motion.div>
        </section>
      </main>
    </>);

}
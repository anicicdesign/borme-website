import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import { defaultLanguage } from '@/lib/i18n/config';

type StepId = 'size' | 'wood' | 'collection' | 'colour' | 'inquiry';

interface Selection {
  size: string;
  wood: string;
  collection: string;
  colour: string;
  customColour: string;
}

const STEPS: StepId[] = ['size', 'wood', 'collection', 'colour', 'inquiry'];

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40, transition: { duration: 0.25, ease: 'easeIn' as const } }),
} as const;

export default function StumpConfigurator() {
  const { t } = useTranslation();
  const { lang } = useParams<{ lang: string }>();
  const currentLang = lang ?? defaultLanguage;

  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selection, setSelection] = useState<Selection>({ size: '', wood: '', collection: '', colour: '', customColour: '' });
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const currentStep = STEPS[stepIndex];
  const totalSteps = STEPS.length;

  const goNext = () => { setDirection(1); setStepIndex((i) => Math.min(i + 1, totalSteps - 1)); };
  const goBack = () => { setDirection(-1); setStepIndex((i) => Math.max(i - 1, 0)); };

  const selectOption = (key: keyof Omit<Selection, 'customColour'>, value: string) => {
    setSelection((s) => ({ ...s, [key]: value }));
  };

  const canContinue = () => {
    if (currentStep === 'size') return !!selection.size;
    if (currentStep === 'wood') return !!selection.wood;
    if (currentStep === 'collection') return !!selection.collection;
    if (currentStep === 'colour') return !!selection.colour;
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, email,
          message: notes,
          colour: selection.colour === 'custom' ? selection.customColour : selection.colour,
          size: selection.size,
          wood: selection.wood,
          collection: selection.collection,
          lang: currentLang,
        }),
      });
      setFormState(res.ok ? 'success' : 'error');
    } catch {
      setFormState('error');
    }
  };

  const sizeOptions = t('contact.configurator.steps.size.options', { returnObjects: true }) as { id: string; label: string; desc: string }[];
  const woodOptions = t('contact.configurator.steps.wood.options', { returnObjects: true }) as { id: string; label: string; desc: string }[];
  const collectionOptions = t('contact.configurator.steps.collection.options', { returnObjects: true }) as { id: string; label: string; desc: string }[];
  const swatches = t('contact.configurator.steps.colour.swatches', { returnObjects: true }) as { id: string; label: string; hex: string }[];

  const labelClass = 'block text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2';
  const inputClass = 'w-full bg-transparent border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground transition-colors duration-300';

  if (formState === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-6 py-8"
      >
        <div className="w-8 h-px bg-primary" />
        <h2 className="text-3xl font-light text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
          {t('contact.configurator.success.heading')}
        </h2>
        <p className="text-muted-foreground leading-relaxed">{t('contact.configurator.success.body')}</p>
        <Link
          to={`/${currentLang}/shop`}
          className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300 group mt-2"
        >
          <span>{t('contact.configurator.success.cta')}</span>
          <span className="block w-8 h-px bg-current transition-all duration-500 group-hover:w-14" />
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Progress indicator */}
      <div className="flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1 last:flex-none">
            <div className={`flex items-center justify-center w-6 h-6 rounded-full border text-xs transition-all duration-300 ${
              i < stepIndex
                ? 'bg-foreground border-foreground text-background'
                : i === stepIndex
                ? 'border-foreground text-foreground'
                : 'border-border text-muted-foreground'
            }`}>
              {i < stepIndex ? <Check size={12} strokeWidth={2.5} /> : <span>{i + 1}</span>}
            </div>
            <span className={`text-xs tracking-widest uppercase hidden sm:block ${i === stepIndex ? 'text-foreground' : 'text-muted-foreground'}`}>
              {t(`contact.configurator.steps.${s}.label`)}
            </span>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-px transition-colors duration-300 ${i < stepIndex ? 'bg-foreground' : 'bg-border'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="overflow-hidden min-h-[320px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="flex flex-col gap-6"
          >
            <h2
              className="text-2xl md:text-3xl font-light text-foreground"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}
            >
              {t(`contact.configurator.steps.${currentStep}.heading`)}
            </h2>

            {/* Size */}
            {currentStep === 'size' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {sizeOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => selectOption('size', opt.id)}
                    className={`text-left border p-5 transition-all duration-200 ${
                      selection.size === opt.id ? 'border-foreground bg-foreground/5' : 'border-border hover:border-foreground/50'
                    }`}
                  >
                    <p className="text-base font-medium text-foreground mb-1">{opt.label}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{opt.desc}</p>
                  </button>
                ))}
              </div>
            )}

            {/* Wood */}
            {currentStep === 'wood' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {woodOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => selectOption('wood', opt.id)}
                    className={`text-left border p-5 transition-all duration-200 ${
                      selection.wood === opt.id ? 'border-foreground bg-foreground/5' : 'border-border hover:border-foreground/50'
                    }`}
                  >
                    <p className="text-base font-medium text-foreground mb-1">{opt.label}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{opt.desc}</p>
                  </button>
                ))}
              </div>
            )}

            {/* Collection */}
            {currentStep === 'collection' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {collectionOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => selectOption('collection', opt.id)}
                    className={`text-left border p-5 transition-all duration-200 ${
                      selection.collection === opt.id ? 'border-foreground bg-foreground/5' : 'border-border hover:border-foreground/50'
                    }`}
                  >
                    <p className="text-base font-medium text-foreground mb-1">{opt.label}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{opt.desc}</p>
                  </button>
                ))}
              </div>
            )}

            {/* Colour */}
            {currentStep === 'colour' && (
              <div className="flex flex-col gap-5">
                <p className="text-xs text-muted-foreground">{t('contact.configurator.steps.colour.note')}</p>
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                  {swatches.map((sw) => (
                    <button
                      key={sw.id}
                      onClick={() => selectOption('colour', sw.id)}
                      className="flex flex-col items-center gap-2 group"
                      title={sw.label}
                    >
                      <div
                        className={`w-12 h-12 rounded-full border-2 transition-all duration-200 ${
                          selection.colour === sw.id ? 'border-foreground scale-110' : 'border-transparent group-hover:border-foreground/40'
                        }`}
                        style={sw.hex ? { backgroundColor: sw.hex } : { background: 'linear-gradient(135deg, hsl(var(--background)), hsl(var(--primary)), hsl(var(--foreground)))' }}
                      />
                      <span className="text-xs text-muted-foreground text-center leading-tight">{sw.label}</span>
                    </button>
                  ))}
                </div>
                {selection.colour === 'custom' && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                    <label htmlFor="customColour" className={labelClass}>
                      {t('contact.configurator.steps.inquiry.customColourLabel')}
                    </label>
                    <input
                      id="customColour"
                      type="text"
                      value={selection.customColour}
                      onChange={(e) => setSelection((s) => ({ ...s, customColour: e.target.value }))}
                      placeholder={t('contact.configurator.steps.inquiry.customColourPlaceholder')}
                      className={inputClass}
                    />
                  </motion.div>
                )}
              </div>
            )}

            {/* Inquiry */}
            {currentStep === 'inquiry' && (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" id="configurator-form" noValidate>
                {/* Summary */}
                <div className="border border-border p-5 flex flex-col gap-3">
                  <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    {t('contact.configurator.steps.inquiry.summaryTitle')}
                  </p>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                    {(['size', 'wood', 'collection', 'colour'] as const).map((key) => (
                      <div key={key} className="flex items-baseline gap-2">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">
                          {t(`contact.configurator.summary.${key}`)}
                        </span>
                        <span className="text-sm text-foreground capitalize">
                          {key === 'colour' && selection.colour === 'custom'
                            ? selection.customColour || '—'
                            : selection[key] || '—'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="cfg-name" className={labelClass}>{t('contact.configurator.steps.inquiry.name')}</label>
                  <input id="cfg-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder={t('contact.configurator.steps.inquiry.namePlaceholder')} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="cfg-email" className={labelClass}>{t('contact.configurator.steps.inquiry.email')}</label>
                  <input id="cfg-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('contact.configurator.steps.inquiry.emailPlaceholder')} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="cfg-notes" className={labelClass}>{t('contact.configurator.steps.inquiry.notes')}</label>
                  <textarea id="cfg-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t('contact.configurator.steps.inquiry.notesPlaceholder')} className={`${inputClass} resize-none`} />
                </div>

                {formState === 'error' && (
                  <p className="text-sm text-destructive">{t('contact.configurator.error')}</p>
                )}
              </form>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <button
          onClick={goBack}
          disabled={stepIndex === 0}
          className="text-sm tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground disabled:opacity-0 transition-colors duration-200"
        >
          {t('contact.configurator.back')}
        </button>

        {currentStep !== 'inquiry' ? (
          <button
            onClick={goNext}
            disabled={!canContinue()}
            className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-foreground/70 hover:text-foreground disabled:opacity-30 transition-colors duration-300 group"
          >
            <span>{t('contact.configurator.next')}</span>
            <span className="block w-8 h-px bg-current transition-all duration-500 group-hover:w-14" />
          </button>
        ) : (
          <button
            type="submit"
            form="configurator-form"
            disabled={formState === 'sending' || !name || !email}
            className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-foreground/70 hover:text-foreground disabled:opacity-30 transition-colors duration-300 group"
          >
            <span>{formState === 'sending' ? t('contact.configurator.steps.inquiry.sending') : t('contact.configurator.steps.inquiry.submit')}</span>
            <span className="block w-8 h-px bg-current transition-all duration-500 group-hover:w-14" />
          </button>
        )}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import { useLanguage } from '@/i18n/context';
import {
  QANAVALLE_WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  formatInquiryWhatsAppMessage,
} from '@/utils/whatsapp';
import { KineticHeadline, RevealBlock } from '@/components/ui/MotionPrimitives';
import { PosterButton } from '@/components/ui/PosterButton';

export function ContactSection() {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [projectType, setProjectType] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(QANAVALLE_WHATSAPP_DISPLAY);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError(t.contact.validationNameRequired);
      return;
    }
    if (trimmed.length < 2) {
      setError(t.contact.validationNameMin);
      return;
    }
    setError(null);

    const formatted = formatInquiryWhatsAppMessage(
      {
        name: trimmed,
        organization,
        projectType,
        budgetRange,
        message,
      },
      lang
    );
    window.open(buildWhatsAppUrl(formatted, lang), '_blank', 'noopener,noreferrer');
  };

  const fieldClasses =
    'mt-2 w-full border-2 border-[#F4F0E8]/25 bg-[#111111] px-3.5 py-3 text-sm font-medium text-[#F4F0E8] placeholder-[#858585] transition-colors focus:border-[#F5E900] focus:outline-none';

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#9E1022] py-20 text-[#F4F0E8] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="poster-grain pointer-events-none absolute inset-0 mix-blend-overlay"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Colossal Poster Closing Headline & Direct WhatsApp */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="font-mono text-xs font-bold tracking-[0.2em] text-[#F5E900] uppercase">
                {t.contact.folio} — {t.contact.label}
              </div>

              <h2 className="mt-5 font-poster text-6xl leading-[0.86] tracking-[-0.02em] text-[#F4F0E8] uppercase sm:text-8xl lg:text-[6.75rem]">
                <span className="block">
                  <KineticHeadline text={t.contact.headlineLine1} delay={0} />
                </span>
                <span className="block text-[#F5E900]">
                  <KineticHeadline text={t.contact.headlineLine2} delay={0.08} />
                </span>
                <span className="block">
                  <KineticHeadline text={t.contact.headlineLine3} delay={0.16} />
                </span>
              </h2>

              <RevealBlock delay={0.14}>
                <p className="mt-6 max-w-md text-base font-medium leading-relaxed text-[#F4F0E8]/90">
                  {t.contact.subtitle}
                </p>
              </RevealBlock>
            </div>

            {/* Direct WhatsApp Box */}
            <RevealBlock delay={0.18}>
              <div className="mt-10 border-2 border-[#111111] bg-[#111111] p-6 shadow-[6px_6px_0_#F5E900] transition-shadow duration-300 hover:shadow-[9px_9px_0_#F5E900]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#F5E900] uppercase">
                    {t.contact.whatsappDirectLabel}
                  </span>
                  <div aria-hidden="true" className="h-4 w-20 poster-barcode text-[#F4F0E8]/70" />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-poster text-3xl tracking-wide text-[#F4F0E8] sm:text-4xl">
                    {QANAVALLE_WHATSAPP_DISPLAY}
                  </span>
                  <motion.button
                    type="button"
                    onClick={handleCopyNumber}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                    className="inline-flex cursor-pointer items-center gap-1.5 border border-[#F4F0E8]/30 px-3 py-1.5 font-mono text-xs font-bold text-[#F4F0E8] uppercase transition-colors hover:border-[#F5E900] hover:text-[#F5E900]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#F5E900]" aria-hidden="true" />
                        <span className="text-[#F5E900]">{t.contact.copiedNumber}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.contact.copyNumber}</span>
                      </>
                    )}
                  </motion.button>
                </div>

                <div className="mt-5">
                  <PosterButton
                    href={buildWhatsAppUrl(undefined, lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="yellow"
                    data-cursor="CHAT"
                    className="w-full"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contact.whatsappDirectBtn}</span>
                  </PosterButton>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Functional WhatsApp Brief Builder */}
          <RevealBlock className="lg:col-span-6" delay={0.12}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border-2 border-[#111111] bg-[#111111] p-6 shadow-[8px_8px_0_#111111] transition-shadow duration-300 focus-within:shadow-[10px_10px_0_#F5E900] sm:p-9"
            >
              <div className="border-b border-[#F4F0E8]/15 pb-4">
                <h3 className="font-poster text-3xl tracking-wide text-[#F5E900] uppercase">
                  {t.contact.formTitle}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[#858585]">
                  {t.contact.formHonestNote}
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block font-mono text-[11px] font-bold tracking-wider text-[#F4F0E8] uppercase"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={t.contact.namePlaceholder}
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? 'inquiry-name-error' : undefined}
                    className={fieldClasses}
                  />
                  {error && (
                    <p
                      id="inquiry-name-error"
                      role="alert"
                      className="mt-2 font-mono text-xs font-bold text-[#F5E900]"
                    >
                      {error}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-org"
                    className="block font-mono text-[11px] font-bold tracking-wider text-[#F4F0E8] uppercase"
                  >
                    {t.contact.orgLabel}
                  </label>
                  <input
                    id="inquiry-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder={t.contact.orgPlaceholder}
                    className={fieldClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-type"
                    className="block font-mono text-[11px] font-bold tracking-wider text-[#F4F0E8] uppercase"
                  >
                    {t.contact.typeLabel}
                  </label>
                  <select
                    id="inquiry-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className={fieldClasses}
                  >
                    <option value="">{t.contact.typePlaceholder}</option>
                    {t.contact.projectTypeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-budget"
                    className="block font-mono text-[11px] font-bold tracking-wider text-[#F4F0E8] uppercase"
                  >
                    {t.contact.budgetLabel}
                  </label>
                  <select
                    id="inquiry-budget"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className={fieldClasses}
                  >
                    <option value="">{t.contact.budgetPlaceholder}</option>
                    {t.contact.budgetOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="inquiry-message"
                  className="block font-mono text-[11px] font-bold tracking-wider text-[#F4F0E8] uppercase"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className={fieldClasses}
                />
              </div>

              <div className="mt-7">
                <PosterButton type="submit" variant="yellow" data-cursor="SEND" className="w-full sm:w-auto">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.submitCta}</span>
                </PosterButton>
              </div>
            </form>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}

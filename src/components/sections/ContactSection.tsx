import React, { useState } from 'react';
import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import { useLanguage } from '@/i18n/context';
import {
  QANAVALLE_WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  formatInquiryWhatsAppMessage,
} from '@/utils/whatsapp';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function ContactSection() {
  const { lang, t } = useLanguage();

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
      // Clipboard API may be unavailable in non-HTTPS contexts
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

    const targetUrl = buildWhatsAppUrl(formatted, lang);
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const inputClassName =
    'mt-2 w-full rounded-xl border border-[rgba(148,163,184,0.2)] bg-[#05070B] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/55 transition-colors focus:border-[#3B82F6] focus:outline-none';

  return (
    <section
      id="contact"
      className="relative border-t border-[rgba(148,163,184,0.14)] bg-[#090E17] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={t.contact.index}
          label={t.contact.label}
          title={t.contact.headline}
          subtitle={t.contact.subtitle}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Direct WhatsApp Card */}
          <div className="lg:col-span-5">
            <SpotlightCard
              className="h-full bg-[#101827]/90"
              innerClassName="p-7 sm:p-9 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#3B82F6]/45 bg-[#2563FF]/15 text-[#67E8F9]">
                  <MessageCircle className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-[#F8FAFC]">
                  {t.contact.whatsappCardTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {t.contact.whatsappCardDesc}
                </p>

                <div className="mt-7 rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#05070B]/80 p-4">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#94A3B8] uppercase">
                    WhatsApp
                  </span>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-lg font-medium text-[#F8FAFC]">
                      {QANAVALLE_WHATSAPP_DISPLAY}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyNumber}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#101827] px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#67E8F9]" aria-hidden="true" />
                          <span className="text-[#67E8F9]">{t.contact.copiedNumber}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.contact.copyNumber}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <MagneticButton
                  href={buildWhatsAppUrl(undefined, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full justify-center"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.whatsappDirectBtn}</span>
                </MagneticButton>
              </div>
            </SpotlightCard>
          </div>

          {/* Functional WhatsApp Brief Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#05070B]/85 p-6 sm:p-9"
            >
              <h3 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                {t.contact.formTitle}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                {t.contact.formHonestNote}
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold tracking-wide text-[#F8FAFC]"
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
                    className={inputClassName}
                  />
                  {error && (
                    <p
                      id="inquiry-name-error"
                      role="alert"
                      className="mt-2 text-xs font-medium text-[#67E8F9]"
                    >
                      {error}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-org"
                    className="block text-xs font-semibold tracking-wide text-[#F8FAFC]"
                  >
                    {t.contact.orgLabel}
                  </label>
                  <input
                    id="inquiry-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder={t.contact.orgPlaceholder}
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-type"
                    className="block text-xs font-semibold tracking-wide text-[#F8FAFC]"
                  >
                    {t.contact.typeLabel}
                  </label>
                  <select
                    id="inquiry-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className={inputClassName}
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
                    className="block text-xs font-semibold tracking-wide text-[#F8FAFC]"
                  >
                    {t.contact.budgetLabel}
                  </label>
                  <select
                    id="inquiry-budget"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className={inputClassName}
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

              <div className="mt-5">
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-semibold tracking-wide text-[#F8FAFC]"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className={inputClassName}
                />
              </div>

              <div className="mt-7">
                <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.submitCta}</span>
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

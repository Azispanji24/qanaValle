import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { SERVICES_DATA } from '@/data/services';
import { useLanguage } from '@/i18n/context';
import { BrandMark } from '@/components/ui/BrandMark';
import { RevealBlock } from '@/components/ui/MotionPrimitives';
import { POSTER_EASE } from '@/utils/motion';
import {
  QANAVALLE_WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '@/utils/whatsapp';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#works', label: t.nav.works },
    { href: '#services', label: t.nav.services },
    { href: '#studio', label: t.nav.studio },
    { href: '#process', label: t.nav.process },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="relative overflow-hidden border-t-2 border-[#F5E900] bg-[#111111] text-[#F4F0E8]">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <RevealBlock className="lg:col-span-4" delay={0}>
            <a href="#home" aria-label="Qanavalle Top" className="inline-block transition-transform duration-200 hover:scale-[1.03]">
              <BrandMark />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#858585]">
              {t.footer.description}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.18em] text-[#F5E900] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#F5E900]" aria-hidden="true" />
              <span>{t.footer.edition}</span>
            </div>
          </RevealBlock>

          <RevealBlock className="lg:col-span-3" delay={0.06}>
            <h2 className="font-mono text-xs font-bold tracking-[0.18em] text-[#F5E900] uppercase">
              {t.footer.navTitle}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#F4F0E8]/80">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 transition-all duration-200 hover:translate-x-1 hover:text-[#F5E900]"
                  >
                    <span className="h-[1px] w-0 bg-[#F5E900] transition-all duration-200 group-hover:w-3" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </RevealBlock>

          <RevealBlock className="lg:col-span-3" delay={0.12}>
            <h2 className="font-mono text-xs font-bold tracking-[0.18em] text-[#F5E900] uppercase">
              {t.footer.servicesTitle}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#F4F0E8]/80">
              {SERVICES_DATA.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="group inline-flex items-center gap-1.5 transition-all duration-200 hover:translate-x-1 hover:text-[#F5E900]"
                  >
                    <span className="h-[1px] w-0 bg-[#F5E900] transition-all duration-200 group-hover:w-3" />
                    <span>{service.title[lang]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </RevealBlock>

          <RevealBlock className="flex flex-col justify-between gap-6 lg:col-span-2" delay={0.18}>
            <div>
              <h2 className="font-mono text-xs font-bold tracking-[0.18em] text-[#F5E900] uppercase">
                {t.footer.contactTitle}
              </h2>
              <a
                href={buildWhatsAppUrl(undefined, lang)}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="CHAT"
                className="group mt-4 inline-flex items-center gap-1.5 font-mono text-sm font-bold text-[#F4F0E8] transition-colors hover:text-[#F5E900]"
              >
                <span>{QANAVALLE_WHATSAPP_DISPLAY}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <a
              href="#home"
              aria-label="Back to top"
              className="group inline-flex w-fit items-center gap-2 border border-[#F4F0E8]/25 bg-[#181818] px-3.5 py-2 font-mono text-[10px] font-bold tracking-[0.16em] text-[#F4F0E8] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5E900] hover:bg-[#F5E900] hover:text-[#111111]"
            >
              <span>TOP</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </RevealBlock>
        </div>

        {/* Interactive Oversized Closing Wordmark (Footer.design pattern) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: POSTER_EASE }}
          aria-hidden="true"
          className="mt-12 select-none overflow-hidden border-t border-[#F4F0E8]/15 pt-6 text-center"
        >
          <span className="inline-block font-poster text-[15.5vw] leading-[0.82] tracking-[-0.03em] text-[#F4F0E8]/12 uppercase transition-colors duration-300 hover:text-[#F5E900]/35 sm:text-[13vw] lg:text-[9.5rem]">
            QANAVALLE
          </span>
        </motion.div>

        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#F4F0E8]/15 pt-5 font-mono text-[11px] text-[#858585] sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} QANAVALLE. {t.footer.rights}
          </p>
          <p>EXPERIMENTAL POSTER WEB EXHIBITION</p>
        </div>
      </div>
    </footer>
  );
}

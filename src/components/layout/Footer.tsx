import { ArrowUpRight } from 'lucide-react';
import { SERVICES_DATA } from '@/data/services';
import { useLanguage } from '@/i18n/context';
import { BrandMark } from '@/components/ui/BrandMark';
import {
  QANAVALLE_WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '@/utils/whatsapp';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { lang, t } = useLanguage();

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
    <footer className="border-t-2 border-[#F5E900] bg-[#111111] text-[#F4F0E8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Qanavalle Top">
              <BrandMark />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#858585]">
              {t.footer.description}
            </p>
            <div className="mt-5 font-mono text-[10px] font-bold tracking-[0.18em] text-[#F5E900] uppercase">
              {t.footer.edition}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-bold tracking-[0.18em] text-[#F5E900] uppercase">
              {t.footer.navTitle}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#F4F0E8]/80">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-[#F5E900]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-bold tracking-[0.18em] text-[#F5E900] uppercase">
              {t.footer.servicesTitle}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#F4F0E8]/80">
              {SERVICES_DATA.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="transition-colors hover:text-[#F5E900]">
                    {service.title[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-bold tracking-[0.18em] text-[#F5E900] uppercase">
              {t.footer.contactTitle}
            </h2>
            <a
              href={buildWhatsAppUrl(undefined, lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-sm font-bold text-[#F4F0E8] transition-colors hover:text-[#F5E900]"
            >
              <span>{QANAVALLE_WHATSAPP_DISPLAY}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#F4F0E8]/15 pt-6 font-mono text-[11px] text-[#858585] sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} QANAVALLE. {t.footer.rights}
          </p>
          <p>EXPERIMENTAL POSTER WEB EXHIBITION</p>
        </div>
      </div>
    </footer>
  );
}

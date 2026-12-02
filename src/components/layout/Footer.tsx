import { MessageCircle } from 'lucide-react';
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
    { href: '#services', label: t.nav.services },
    { href: '#works', label: t.nav.works },
    { href: '#process', label: t.nav.process },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-[rgba(148,163,184,0.16)] bg-[#05070B]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Qanavalle Top">
              <BrandMark />
            </a>
            <p className="mt-3 font-mono text-xs text-[#67E8F9]/90">
              “Digital Experiences, Crafted Beyond Ordinary.”
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              {t.footer.description}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-medium tracking-[0.18em] text-[#F8FAFC] uppercase">
              {t.footer.navTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#F8FAFC]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-medium tracking-[0.18em] text-[#F8FAFC] uppercase">
              {t.footer.servicesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              {SERVICES_DATA.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-[#F8FAFC]"
                  >
                    {service.title[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-medium tracking-[0.18em] text-[#F8FAFC] uppercase">
              {t.footer.contactTitle}
            </h2>
            <p className="mt-4 text-xs text-[#94A3B8]">
              {t.footer.whatsappLabel}
            </p>
            <a
              href={buildWhatsAppUrl(undefined, lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 font-mono text-sm font-medium text-[#F8FAFC] transition-colors hover:text-[#67E8F9]"
            >
              <MessageCircle className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
              <span>{QANAVALLE_WHATSAPP_DISPLAY}</span>
            </a>
            <p className="mt-4 text-xs leading-relaxed text-[#94A3B8]">
              {t.footer.availabilityNote}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[rgba(148,163,184,0.14)] pt-8 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} Qanavalle. {t.footer.rights}
          </p>
          <p className="font-mono text-[11px] text-[#94A3B8]/80">
            Dark Luxury × Futuristic Digital
          </p>
        </div>
      </div>
    </footer>
  );
}

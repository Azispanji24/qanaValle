import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '@/i18n/context';
import { BrandMark } from '@/components/ui/BrandMark';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { cn } from '@/utils/cn';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#services', label: t.nav.services },
    { href: '#works', label: t.nav.works },
    { href: '#process', label: t.nav.process },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const whatsappHref = buildWhatsAppUrl(undefined, lang);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled || mobileOpen
          ? 'border-b border-[rgba(148,163,184,0.16)] bg-[#05070B]/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#67E8F9]"
          aria-label="Qanavalle Home"
        >
          <BrandMark />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#94A3B8] transition-colors duration-200 hover:text-[#F8FAFC]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#090E17]/90 p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              className={cn(
                'rounded-md px-2.5 py-1.5 transition-colors',
                lang === 'id'
                  ? 'bg-[#2563FF] text-[#F8FAFC]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              )}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={cn(
                'rounded-md px-2.5 py-1.5 transition-colors',
                lang === 'en'
                  ? 'bg-[#2563FF] text-[#F8FAFC]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              )}
            >
              EN
            </button>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#3B82F6]/50 bg-[#2563FF] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F8FAFC] transition-all duration-200 hover:bg-[#3B82F6] hover:shadow-[0_0_24px_-4px_rgba(37,99,255,0.65)]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.cta}</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
            aria-label={t.a11y.switchLanguage}
            className="rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#090E17] px-2.5 py-2 font-mono text-xs font-medium text-[#F8FAFC]"
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#090E17] text-[#F8FAFC]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[rgba(148,163,184,0.16)] bg-[#05070B]/95 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-[#94A3B8] transition-colors hover:bg-[#101827] hover:text-[#F8FAFC]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 border-t border-[rgba(148,163,184,0.14)] pt-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563FF] px-5 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#3B82F6]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.cta}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

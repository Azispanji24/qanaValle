import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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
    { href: '#works', label: t.nav.works },
    { href: '#services', label: t.nav.services },
    { href: '#studio', label: t.nav.studio },
    { href: '#process', label: t.nav.process },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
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
          ? 'border-b-2 border-[#F4F0E8]/15 bg-[#111111]/95 backdrop-blur-md'
          : 'border-b border-[#F4F0E8]/15 bg-[#9E1022]/40 backdrop-blur-sm'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" aria-label="Qanavalle Home">
          <BrandMark />
        </a>

        {/* Desktop Exhibition Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs font-medium tracking-[0.14em] text-[#F4F0E8]/85 uppercase transition-colors hover:text-[#F5E900]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Language Switcher + CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex border border-[#F4F0E8]/30 bg-[#111111] p-0.5 font-mono text-[11px] font-bold"
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              className={cn(
                'px-2.5 py-1 transition-colors',
                lang === 'id'
                  ? 'bg-[#F5E900] text-[#111111]'
                  : 'text-[#F4F0E8]/80 hover:text-[#F4F0E8]'
              )}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={cn(
                'px-2.5 py-1 transition-colors',
                lang === 'en'
                  ? 'bg-[#F5E900] text-[#111111]'
                  : 'text-[#F4F0E8]/80 hover:text-[#F4F0E8]'
              )}
            >
              EN
            </button>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[#111111] bg-[#F5E900] px-4 py-2 font-mono text-xs font-bold tracking-[0.12em] text-[#111111] uppercase transition-colors hover:bg-[#F4F0E8]"
          >
            <span>{t.nav.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
            aria-label={t.a11y.switchLanguage}
            className="border border-[#F4F0E8]/35 bg-[#111111] px-2.5 py-1.5 font-mono text-xs font-bold text-[#F5E900]"
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#F4F0E8]/35 bg-[#111111] text-[#F4F0E8]"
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
          className="border-t-2 border-[#F5E900] bg-[#111111] px-4 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#F4F0E8]/10">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3.5 font-poster text-2xl tracking-wide text-[#F4F0E8] uppercase transition-colors hover:text-[#F5E900]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#858585]">0{idx + 1}</span>
              </a>
            ))}
          </nav>
          <div className="mt-5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 bg-[#F5E900] px-5 py-3.5 font-mono text-xs font-bold tracking-[0.14em] text-[#111111] uppercase"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
